# TernalExpress: Danh sách việc cần làm

Thứ tự từ trên xuống là thứ tự nên làm: việc sau thường cần việc trước. Mỗi dòng là **một chức năng** (xem danh sách, thêm, sửa, xóa là các dòng riêng).

- **Phạm vi:** `BE` = Spring Boot, `FE` = Next.js, `BE+FE` = cả hai. `Hạ tầng` = cấu hình, Docker, CI.
- **Màn hình:** trang mẫu tương ứng trong `ui-static/` để chuyển sang Next.js.
- **Xong một chức năng** = API + test (unit hoặc integration) + màn hình chạy được + cập nhật OpenAPI.
- Cột ✓ để đánh dấu khi xong.

---

## Giai đoạn 0. Nền móng

| ✓ | # | Việc | Phạm vi | Ghi chú |
|---|---|---|---|---|
| ✓ | 0.1 | Khởi tạo git ở **gốc** monorepo, `.gitignore` chung (bỏ `.idea/`, `node_modules/`, `target/`, `.env`), tạo repo public trên GitHub | Hạ tầng | Repo public `ternal-qtri/ternal-express`, commit đầu `2df3925` (18/12/2026) |
| ✓ | 0.2 | Đồng bộ PLAN với dự án vừa tạo: Maven, package `com.ternal`, daisyUI; nâng Java 17 → 25 trong `pom.xml` | Tài liệu | Đã chốt 18/12/2026 |
| ✓ | 0.3 | `docker-compose.yml` profile `core`: PostgreSQL, Redis, Mailpit | Hạ tầng | Postgres map ra cổng 5433 (5432 đã có Postgres khác), cổng chỉ mở trên 127.0.0.1 |
| ✓ | 0.4 | `.env` + `.env.example`; tách cấu hình theo profile `dev` / `test` / `prod`; bỏ mật khẩu DB ghi cứng trong `application.properties` | BE | Profile `dev` đọc `.env` qua `spring.config.import`, là profile mặc định |
| ✓ | 0.5 | Thêm Flyway, đổi `ddl-auto=update` → `validate`, migration đầu tiên | BE | `V1__extensions.sql`: `unaccent`, `pg_trgm` |
| ✓ | 0.6 | Thêm dependency còn thiếu: Redis, Flyway, Spring Modulith, Testcontainers, jjwt | BE | Modulith 2.0.10 (dòng cho Boot 4.0), Testcontainers 2.0.5 (Boot quản lý), jjwt 0.13.0 |
| ✓ | 0.7 | Tạo cấu trúc package theo module: `auth`, `user`, `category`, `article`, `media`, `comment`, `moderation`, `search`, `shared` | BE | Mỗi module có `package-info.java` mô tả phạm vi |
| ✓ | 0.8 | Test kiến trúc Spring Modulith (`ApplicationModules.verify()`) | BE | `ModularityTests`: kiểm tra đủ 9 module + `verify()`; đã thử vi phạm cố ý, test báo đỏ đúng |
| ✓ | 0.9 | Test context chạy với Testcontainers PostgreSQL | BE | `TestcontainersConfiguration` dùng chung, kiểm tra Flyway V1 và extension |
| ✓ | 0.10 | Xử lý lỗi chung: `ProblemDetail` (RFC 9457), định dạng lỗi validation theo từng field | BE | `shared.web.GlobalExceptionHandler`: `errors[{field, message}]`, 409 khi xung đột `@Version`, 500 không lộ chi tiết |
| ✓ | 0.11 | Springdoc OpenAPI + script sinh type TypeScript (`openapi-typescript`) | BE+FE | `npm run gen:api` → `frontend/lib/api/schema.d.ts`; tắt tài liệu API ở prod |
| ✓ | 0.12 | Log dạng JSON, endpoint health | BE | Log ECS ở prod; `/actuator/health/liveness`, `/readiness` (gồm DB, Redis) |
| ✓ | 0.13 | Theme daisyUI: màu primary `#0f766e`, font Inter + Noto Serif, class `.headline` | FE | Chỉ giao diện sáng; font qua `next/font/google` (tự phục vụ, có bộ chữ tiếng Việt) |
| ✓ | 0.14 | Layout công khai: top bar, header, menu danh mục, footer | FE | `app/(public)/layout.tsx`; danh mục tạm ghi cứng trong `getMenuCategories()` tới 2.8 |
| ✓ | 0.15 | Layout admin: drawer, sidebar, topbar, breadcrumb | FE | `AdminShell`; menu chưa lọc theo vai trò (1.11), chưa có menu tài khoản (1.9) |
| | 0.16 | API client: `fetch` gửi cookie, gắn CSRF header, tự gọi refresh khi nhận 401 | FE | |
| ✓ | 0.17 | Component dùng chung: toast, modal xác nhận, phân trang, trạng thái rỗng | FE | `useToast()`, `useConfirm()`, `Pagination` (URL `?page=` đếm từ 1), `EmptyState`; Vitest cho `pageRange` |
| ✓ | 0.18 | CI GitHub Actions: build + test backend, lint + type-check + build frontend | Hạ tầng | `.github/workflows/ci.yml`, chạy khi push `main` và khi mở PR |
| ✓ | 0.19 | `CLAUDE.md`, mẫu ADR, ADR 0001 chọn PostgreSQL | Tài liệu | Kèm cài `mattpocock-skills`, quy trình ở `docs/agents/workflow.md` |

## Giai đoạn 1. Xác thực và người dùng

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 1.1 | Migration bảng `users`, `refresh_tokens` + entity | BE | |
| | 1.2 | Tạo tài khoản ADMIN đầu tiên khi khởi động (đọc từ biến môi trường) | BE | |
| | 1.3 | Đăng ký tài khoản | BE+FE | `register.html` |
| | 1.4 | Gửi email xác minh | BE | Mailpit |
| | 1.5 | Xác minh email | BE+FE | `verify-email.html` |
| | 1.6 | Gửi lại email xác minh | BE+FE | `verify-email.html` |
| | 1.7 | Đăng nhập bằng username/email + mật khẩu (access token + refresh token trong cookie) | BE+FE | `login.html` |
| | 1.8 | Làm mới token: rotation + phát hiện token bị dùng lại | BE+FE | |
| | 1.9 | Lấy thông tin người đang đăng nhập (`GET /me`) cho avatar trên header | BE+FE | Header |
| | 1.10 | Đăng xuất | BE+FE | Menu avatar |
| | 1.11 | Phân quyền theo vai trò ở backend; middleware chặn `/admin` ở Next.js | BE+FE | |
| | 1.12 | Trang 403 | FE | `403.html` |
| | 1.13 | Bảo vệ CSRF | BE+FE | |
| | 1.14 | Chặn tài khoản bị khóa đăng nhập, hiện thông báo | BE+FE | `login.html` |
| | 1.15 | Giới hạn số lần đăng nhập sai (Bucket4j + Redis) | BE+FE | `login.html` |
| | 1.16 | Đăng nhập bằng Google | BE+FE | `login.html` |
| | 1.17 | Quên mật khẩu: gửi liên kết | BE+FE | `forgot-password.html` |
| | 1.18 | Đặt lại mật khẩu | BE+FE | `reset-password.html` |
| | 1.19 | Job xóa refresh token và token đặt lại mật khẩu đã hết hạn | BE | |
| | 1.20 | Xem thông tin cá nhân | BE+FE | `account/profile.html` |
| | 1.21 | Sửa tên hiển thị | BE+FE | `account/profile.html` |
| | 1.22 | Đổi mật khẩu | BE+FE | `account/sessions.html` |
| | 1.23 | Xem danh sách thiết bị đang đăng nhập | BE+FE | `account/sessions.html` |
| | 1.24 | Đăng xuất một thiết bị | BE+FE | `account/sessions.html` |
| | 1.25 | Đăng xuất mọi thiết bị khác | BE+FE | `account/sessions.html` |
| | 1.26 | Liên kết Google với tài khoản có sẵn | BE+FE | `account/profile.html` |
| | 1.27 | Xóa tài khoản | BE+FE | `account/profile.html` |
| | 1.28 | Admin: xem danh sách người dùng (phân trang) | BE+FE | `admin/users.html` |
| | 1.29 | Admin: tìm và lọc người dùng (vai trò, trạng thái, cách đăng nhập) | BE+FE | `admin/users.html` |
| | 1.30 | Admin: đổi vai trò | BE+FE | `admin/users.html` |
| | 1.31 | Admin: khóa tài khoản (thời hạn + lý do) | BE+FE | `admin/users.html` |
| | 1.32 | Admin: mở khóa tài khoản | BE+FE | `admin/users.html` |
| | 1.33 | Admin: đăng xuất người dùng khỏi mọi thiết bị | BE+FE | `admin/users.html` |
| | 1.34 | Admin: gửi lại email xác minh cho người dùng | BE+FE | `admin/users.html` |

## Giai đoạn 2. Danh mục, ảnh và bài viết

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 2.1 | Migration bảng `categories` + entity | BE | |
| | 2.2 | Admin: xem danh sách danh mục | BE+FE | `admin/categories.html` |
| | 2.3 | Admin: thêm danh mục (slug tự sinh, kiểm tra trùng) | BE+FE | `admin/categories.html` |
| | 2.4 | Admin: sửa danh mục | BE+FE | `admin/categories.html` |
| | 2.5 | Admin: đổi thứ tự danh mục | BE+FE | `admin/categories.html` |
| | 2.6 | Admin: ẩn / hiện danh mục trên menu | BE+FE | `admin/categories.html` |
| | 2.7 | Admin: xóa danh mục (chuyển bài sang danh mục khác) | BE+FE | `admin/categories.html` |
| | 2.8 | API danh mục công khai cho menu, gắn vào header | BE+FE | Header |
| | 2.9 | Cấp chữ ký upload Cloudinary | BE | |
| | 2.10 | Component upload ảnh thẳng lên Cloudinary (kiểm tra loại và dung lượng) | FE | |
| | 2.11 | Đổi ảnh đại diện người dùng | BE+FE | `account/profile.html` |
| | 2.12 | Migration bảng `articles`, `tags`, `article_tags`, `article_revisions` + entity | BE | |
| | 2.13 | Admin: xem danh sách bài viết (phân trang) | BE+FE | `admin/articles.html` |
| | 2.14 | Admin: lọc bài theo trạng thái (tab có số đếm) | BE+FE | `admin/articles.html` |
| | 2.15 | Admin: lọc bài theo danh mục và tìm theo tiêu đề | BE+FE | `admin/articles.html` |
| | 2.16 | Tạo bài mới (lưu nháp) với editor TipTap | BE+FE | `admin/article-editor.html` |
| | 2.17 | Sanitize HTML, sinh `content_html` và `content_text` khi lưu | BE | |
| | 2.18 | Sửa bài | BE+FE | `admin/article-editor.html?id=` |
| | 2.19 | Chống ghi đè khi hai người cùng sửa (409 Conflict) | BE+FE | `admin/article-editor.html` |
| | 2.20 | Tự lưu nháp mỗi 30 giây, cảnh báo khi rời trang chưa lưu | FE | `admin/article-editor.html` |
| | 2.21 | Ảnh đại diện bài viết | BE+FE | `admin/article-editor.html` |
| | 2.22 | Chèn ảnh vào nội dung bài | FE | `admin/article-editor.html` |
| | 2.23 | Gắn tag (chọn tag có sẵn hoặc tạo mới) | BE+FE | `admin/article-editor.html` |
| | 2.24 | Trường SEO (meta title, description) + xem trước kết quả Google | BE+FE | `admin/article-editor.html` |
| | 2.25 | Xem trước bài trước khi xuất bản | FE | |
| | 2.26 | Xuất bản ngay | BE+FE | `admin/article-editor.html` |
| | 2.27 | Hẹn giờ xuất bản | BE+FE | `admin/article-editor.html` |
| | 2.28 | Job tự xuất bản bài đến giờ (+ ShedLock) | BE | |
| | 2.29 | Hủy hẹn giờ, chuyển bài về nháp | BE+FE | `admin/article-editor.html` |
| | 2.30 | Lưu trữ (archive) bài | BE+FE | `admin/articles.html` |
| | 2.31 | Xóa bài | BE+FE | `admin/articles.html` |
| | 2.32 | Thao tác hàng loạt: lưu trữ / xóa nhiều bài | BE+FE | `admin/articles.html` |
| | 2.33 | Phát sự kiện `ArticlePublished` / `ArticleUpdated` / `ArticleDeleted` (Modulith, lưu bền vững) | BE | Dùng ở giai đoạn 3, 6, 7 |
| | 2.34 | Lịch sử phiên bản: xem danh sách phiên bản | BE+FE | `admin/article-history.html` |
| | 2.35 | Lịch sử phiên bản: xem nội dung một phiên bản | BE+FE | `admin/article-history.html` |
| | 2.36 | Lịch sử phiên bản: so sánh hai phiên bản | FE | `admin/article-history.html` |
| | 2.37 | Lịch sử phiên bản: khôi phục (tạo phiên bản mới) | BE+FE | `admin/article-history.html` |

## Giai đoạn 3. Trang công khai và SEO

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 3.1 | API bài đã xuất bản: mới nhất, theo danh mục, theo tag, theo tác giả (phân trang) | BE | |
| | 3.2 | Trang chủ: tin chính, tin phụ, danh sách mới nhất, khối theo danh mục | FE | `index.html` |
| | 3.3 | Trang danh mục (phân trang bằng `?page=`) | BE+FE | `category.html` |
| | 3.4 | Trang chi tiết bài (URL `/{danh-muc}/{slug}-{id}`, sai slug thì redirect 301) | BE+FE | `article.html` |
| | 3.5 | Tăng lượt xem (tạm ghi thẳng DB, giai đoạn 6 chuyển sang Redis) | BE | |
| | 3.6 | Bài viết liên quan (cùng danh mục, trùng tag) | BE+FE | `article.html` |
| | 3.7 | Khối "Đọc nhiều" (tạm theo `view_count`) | BE+FE | `index.html`, `category.html` |
| | 3.8 | Trang tag | BE+FE | `tag.html` |
| | 3.9 | Trang tác giả | BE+FE | `author.html` |
| | 3.10 | Metadata SEO: title, description, Open Graph, canonical | FE | |
| | 3.11 | JSON-LD: `NewsArticle`, `BreadcrumbList`, `ProfilePage` | FE | |
| | 3.12 | `sitemap.xml` và Google News sitemap | BE+FE | |
| | 3.13 | `robots.txt` | FE | |
| | 3.14 | ISR + webhook revalidate khi bài thay đổi | BE+FE | |
| | 3.15 | Trang 404 và 500 | FE | `404.html`, `500.html` |
| | 3.16 | Tìm kiếm tạm bằng full-text search của Postgres (`unaccent`) | BE+FE | `search.html` |
| | 3.17 | Đo Lighthouse và Core Web Vitals | Đo lường | |

## Giai đoạn 4. Bình luận

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 4.1 | Migration bảng `comments`, `comment_likes`, `comment_reports` + entity | BE | |
| | 4.2 | Xem bình luận gốc của bài (phân trang cursor) | BE+FE | `article.html` |
| | 4.3 | Xem các trả lời của một bình luận | BE+FE | `article.html` |
| | 4.4 | Viết bình luận | BE+FE | `article.html` |
| | 4.5 | Trả lời bình luận (kèm @mention) | BE+FE | `article.html` |
| | 4.6 | Thích / bỏ thích bình luận | BE+FE | `article.html` |
| | 4.7 | Báo cáo bình luận | BE+FE | `article.html` |
| | 4.8 | Tự ẩn bình luận khi có từ 5 báo cáo | BE | |
| | 4.9 | Giới hạn tần suất viết bình luận | BE | |
| | 4.10 | Xem "Bình luận của tôi" (tab tất cả / bị ẩn) | BE+FE | `account/comments.html` |
| | 4.11 | Xóa bình luận của mình | BE+FE | `account/comments.html` |
| | 4.12 | Admin: xem danh sách bình luận theo trạng thái | BE+FE | `admin/comments.html` |
| | 4.13 | Admin: lọc bình luận (theo bài, chỉ bình luận bị báo cáo, tìm nội dung, theo người viết) | BE+FE | `admin/comments.html` |
| | 4.14 | Admin: ẩn bình luận | BE+FE | `admin/comments.html` |
| | 4.15 | Admin: hiện lại bình luận | BE+FE | `admin/comments.html` |
| | 4.16 | Admin: xóa bình luận | BE+FE | `admin/comments.html` |
| | 4.17 | Admin: khôi phục bình luận đã xóa | BE+FE | `admin/comments.html` |
| | 4.18 | Admin: thao tác hàng loạt trên bình luận | BE+FE | `admin/comments.html` |
| | 4.19 | Admin: khóa người viết ngay từ bình luận (có tùy chọn ẩn hết bình luận của họ) | BE+FE | `admin/comments.html` |
| | 4.20 | Admin: hàng chờ báo cáo, gộp theo bình luận | BE+FE | `admin/reports.html` |
| | 4.21 | Admin: xử lý báo cáo (giữ nguyên / ẩn / xóa) | BE+FE | `admin/reports.html` |
| | 4.22 | Admin: lọc báo cáo theo lý do, tab "Đã xử lý" | BE+FE | `admin/reports.html` |
| | 4.23 | Badge số báo cáo chờ xử lý ở sidebar admin | BE+FE | Sidebar admin |

## Giai đoạn 5. AI lọc bình luận

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 5.1 | Migration bảng `moderation_logs` | BE | |
| | 5.2 | Bước RULE: chuẩn hóa văn bản (teencode, bỏ dấu, ký tự lách) + danh sách từ cấm | BE | |
| | 5.3 | Bước SPAM: link lạ, lặp ký tự, gửi trùng nội dung | BE | |
| | 5.4 | Bước CACHE: dùng lại kết quả cho nội dung đã kiểm tra | BE | |
| | 5.5 | Gọi Gemini với structured output, chống prompt injection | BE | |
| | 5.6 | Timeout, retry, circuit breaker (Resilience4j); Gemini lỗi thì từ chối (fail-closed) | BE | |
| | 5.7 | Gắn pipeline vào luồng viết bình luận, trả lý do bị chặn cho người dùng | BE+FE | `article.html` |
| | 5.8 | Ghi log mọi quyết định kiểm duyệt | BE | |
| | 5.9 | Admin: chỉ số tổng quan và biểu đồ kiểm duyệt | BE+FE | `admin/moderation-logs.html` |
| | 5.10 | Admin: xem danh sách log, lọc theo kết quả, bước, loại vi phạm | BE+FE | `admin/moderation-logs.html` |
| | 5.11 | Admin: xem chi tiết một log | BE+FE | `admin/moderation-logs.html` |
| | 5.12 | Admin: đánh dấu AI chặn sai / bỏ lọt (bắt buộc ghi chú) | BE+FE | `admin/moderation-logs.html` |
| | 5.13 | Admin: xuất tập eval dạng JSONL | BE+FE | `admin/moderation-logs.html` |
| | 5.14 | Báo cáo đã xác nhận vi phạm được đưa vào tập eval | BE+FE | `admin/reports.html` |
| | 5.15 | Tập eval khoảng 300 bình luận có nhãn + script đo precision / recall / F1 | BE | `docs/ai-eval.md` |
| | 5.16 | Test giả lập Gemini bằng WireMock, test các ca prompt injection | BE | |

## Giai đoạn 6. Redis và trang tổng quan

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 6.1 | Đo k6 **trước** khi có cache (lấy số liệu gốc) | Đo lường | |
| | 6.2 | Cache chi tiết bài, xóa cache khi bài thay đổi | BE | |
| | 6.3 | Cache danh sách trang chủ và danh mục | BE | |
| | 6.4 | Xử lý cache stampede, cache penetration, TTL có jitter | BE | |
| | 6.5 | Đếm lượt xem bằng Redis, job gộp ghi xuống DB mỗi 5 phút | BE | |
| | 6.6 | Trending theo giờ (sorted set) cho khối "Đọc nhiều" / "Xu hướng" | BE+FE | `index.html` |
| | 6.7 | Giới hạn tần suất chung cho API | BE | |
| | 6.8 | Đo k6 **sau** khi có cache, ghi kết quả vào README | Đo lường | |
| | 6.9 | Tổng quan: các ô "việc cần làm" (báo cáo chờ, bình luận tự ẩn, bản nháp) | BE+FE | `admin/dashboard.html` |
| | 6.10 | Tổng quan: chỉ số 24 giờ (lượt xem, bài xuất bản, bình luận, người dùng mới) | BE+FE | `admin/dashboard.html` |
| | 6.11 | Tổng quan: biểu đồ lượt xem 14 ngày | BE+FE | `admin/dashboard.html` |
| | 6.12 | Tổng quan: danh sách bài sắp xuất bản | BE+FE | `admin/dashboard.html` |
| | 6.13 | Tổng quan: bài đọc nhiều hôm nay | BE+FE | `admin/dashboard.html` |

## Giai đoạn 7. Elasticsearch

| ✓ | # | Việc | Phạm vi | Màn hình |
|---|---|---|---|---|
| | 7.1 | Thêm Elasticsearch (plugin `analysis-icu`) vào Docker Compose profile `search` | Hạ tầng | |
| | 7.2 | Tạo index với analyzer tiếng Việt, truy cập qua alias | BE | |
| | 7.3 | Đồng bộ bài viết sang ES qua outbox (lắng nghe sự kiện ở 2.33) | BE | |
| | 7.4 | Admin: reindex toàn bộ không downtime | BE | |
| | 7.5 | Tìm kiếm có dấu / không dấu, xếp hạng theo độ liên quan + độ mới | BE+FE | `search.html` |
| | 7.6 | Highlight từ khóa trong kết quả | BE+FE | `search.html` |
| | 7.7 | Lọc theo danh mục và khoảng thời gian (kèm số lượng) | BE+FE | `search.html` |
| | 7.8 | Sắp xếp theo liên quan / mới nhất | BE+FE | `search.html` |
| | 7.9 | Gợi ý khi gõ (autocomplete) ở ô tìm kiếm trên header | BE+FE | Header |
| | 7.10 | Gợi ý "Có phải bạn muốn tìm" khi gõ sai | BE+FE | `search.html` |
| | 7.11 | Bài liên quan bằng `more_like_this` (thay cách ở 3.6) | BE | `article.html` |
| | 7.12 | Chủ đề liên quan ở trang tag (aggregation) | BE+FE | `tag.html` |
| | 7.13 | So sánh Postgres FTS với ES bằng cùng bộ truy vấn, ghi vào README | Đo lường | |
| | 7.14 | Theo dõi độ lệch số bài giữa Postgres và ES | BE | |

## Giai đoạn 8. Observability

| ✓ | # | Việc | Phạm vi | Ghi chú |
|---|---|---|---|---|
| | 8.1 | Docker Compose profile `obs`: Prometheus, Grafana, Loki, Tempo | Hạ tầng | |
| | 8.2 | Metrics Prometheus + metric riêng (kiểm duyệt, Gemini, cache hit) | BE | |
| | 8.3 | Đẩy log sang Loki | Hạ tầng | |
| | 8.4 | Tracing OpenTelemetry → Tempo; trang 500 hiện `traceId` | BE+FE | `500.html` |
| | 8.5 | Dashboard Grafana | Hạ tầng | |
| | 8.6 | Cảnh báo: lỗi 5xx, Gemini lỗi liên tục, lệch Postgres/ES | Hạ tầng | |

## Giai đoạn 9. Hoàn thiện và triển khai

| ✓ | # | Việc | Phạm vi | Ghi chú |
|---|---|---|---|---|
| | 9.1 | Test E2E Playwright: đăng nhập → viết bài → xuất bản → độc giả bình luận | FE | |
| | 9.2 | Dockerfile backend + frontend, đẩy image lên GHCR (`cd.yml`) | Hạ tầng | |
| | 9.3 | Dependabot, CodeQL, branch protection | Hạ tầng | |
| | 9.4 | Job dọn ảnh mồ côi trên Cloudinary | BE | |
| | 9.5 | Triển khai lên VPS, domain, HTTPS bằng Caddy | Hạ tầng | |
| | 9.6 | README: sơ đồ, số liệu k6 / Lighthouse / eval AI, GIF demo | Tài liệu | |
