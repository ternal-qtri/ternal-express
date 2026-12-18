# Dùng PostgreSQL thay MongoDB

Dữ liệu của TernalExpress có quan hệ chặt: người dùng, bài viết, danh mục, tag, bình luận hai cấp, lượt thích, báo cáo, refresh token. Chúng tôi chọn PostgreSQL để khóa ngoại, ràng buộc `UNIQUE` (ví dụ mỗi người chỉ thích một bình luận một lần) và transaction giữ dữ liệu đúng thay cho code ứng dụng. Nội dung TipTap vẫn linh hoạt nhờ cột `jsonb`. Schema quản lý bằng Flyway.

## Considered Options

- **MongoDB** (kế hoạch ban đầu): schema linh hoạt, nhưng phải tự giữ tính toàn vẹn của các quan hệ, và cần replica set để có transaction và Change Streams.
- **PostgreSQL** (chọn): đúng hình dạng dữ liệu, phổ biến trong tin tuyển dụng Java, có sẵn full-text search để làm mốc so sánh với Elasticsearch.

## Consequences

- Đồng bộ sang Elasticsearch dùng transactional outbox (Event Publication Registry của Spring Modulith) thay cho Change Streams.
- Dùng JPA phải chủ động tránh lỗi N+1 (quy ước trong `CLAUDE.md`).
