# TernalExpress

Trang tin tức kiểu VnExpress, dự án học tập và portfolio của một người. Kế hoạch đầy đủ: `docs/PLAN.md`. Danh sách việc theo thứ tự ưu tiên: `docs/BACKLOG.md`.

## Quy tắc bắt buộc

- **Mọi nội dung viết bằng tiếng Việt**: trả lời, tài liệu, spec, ticket, ADR, `GLOSSARY.md`, commit message, mô tả PR, comment trong code. Chỉ giữ tiếng Anh cho định danh trong code, tiền tố Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`) và tên công nghệ. Skill nào có template tiếng Anh thì giữ cấu trúc, viết nội dung bằng tiếng Việt.
- **Không tự chạy `git commit`, `git push`, `git reset`, `gh pr create`** hay bất kỳ lệnh nào ghi lên git/GitHub. Người dùng tự làm. Khi xong một phần việc: kiểm tra (build, test), rồi đưa danh sách lệnh, mỗi lệnh một khối `bash`, kèm commit message gợi ý. Điều này đè lên mọi skill có bước tự commit (ví dụ `/implement`).
- Tạo, sửa, đóng **issue** trên GitHub bằng `gh issue` thì được, vì đó là cách skill quản lý ticket.
- Không commit secret. Biến môi trường đặt trong `.env` (bị ignore), mẫu trong `.env.example`.

## Cấu trúc repo

```
backend/    Spring Boot 4, Java 25, Maven (./mvnw), package gốc com.ternal
frontend/   Next.js 16 App Router, TypeScript, Tailwind 4 + daisyUI 5
ui-static/  Giao diện tĩnh HTML + daisyUI: bản mẫu cho mọi trang, chuyển sang Next.js khi làm từng tính năng
docs/       PLAN.md, BACKLOG.md, adr/, agents/
```

## Lệnh thường dùng

```bash
cp .env.example .env                      # lần đầu: tạo .env rồi điền mật khẩu
docker compose --profile core up -d       # Postgres (cổng 5433), Redis (6379), Mailpit (SMTP 1025, web 8025)
cd backend && ./mvnw spring-boot:run      # chạy backend, profile dev mặc định, đọc ../.env
cd backend && ./mvnw test                 # toàn bộ test backend
cd backend && ./mvnw test -Dtest=TenClassTest   # một class test
cd frontend && npm run dev                # chạy frontend
cd frontend && npm run lint               # lint frontend
cd frontend && npm run typecheck          # type-check frontend (next typegen + tsc)
cd frontend && npm test                   # test Vitest (*.test.ts cạnh file được test)
cd frontend && npm run gen:api            # sinh lib/api/schema.d.ts từ /v3/api-docs (backend phải đang chạy), commit file này
python3 -m http.server 5500 --directory ui-static   # xem giao diện tĩnh
```

## Backend

- **Modular monolith với Spring Modulith.** Mỗi module là một package con trực tiếp của `com.ternal`: `auth`, `user`, `category`, `article`, `media`, `comment`, `moderation`, `search`, `shared`. Module khác chỉ gọi qua API công khai ở package gốc của module; class trong package con (`internal`, ...) là riêng tư. Giao tiếp bất đồng bộ giữa module dùng sự kiện (`ApplicationEventPublisher` + `@ApplicationModuleListener`).
- **PostgreSQL + Spring Data JPA.** Schema chỉ thay đổi qua migration Flyway (`src/main/resources/db/migration/V{n}__mo_ta.sql`), `ddl-auto=validate`. Thời gian dùng `timestamptz` / `Instant`.
- Quy ước JPA (tránh N+1): `spring.jpa.open-in-view=false`; `@ManyToOne(fetch = LAZY)`; danh sách dùng DTO projection hoặc `join fetch`; service trả DTO (ưu tiên `record`), không trả entity ra controller.
- API REST dưới `/api/v1`. Lỗi trả `ProblemDetail` (RFC 9457); lỗi validation trả theo từng field.
- Optimistic locking bằng `@Version`, xung đột trả 409.
- Test: JUnit 5, Testcontainers cho Postgres/Redis/ES (không dùng H2), MockMvc cho API, test `ApplicationModules.verify()` cho ranh giới module (`ModularityTests`). Test tích hợp dùng `@ActiveProfiles("test")` + `@Import(TestcontainersConfiguration.class)`, không phụ thuộc compose đang chạy.
- Cấu hình theo profile: `application.properties` (chung), `application-dev.properties` (local, đọc `.env`), `-test`, `-prod` (chỉ đọc biến môi trường). Không ghi secret vào file properties.
- Thêm module mới: tạo package con của `com.ternal` kèm `package-info.java`, rồi thêm tên vào `ModularityTests`.

## Frontend

- Dựng lại theo trang tương ứng trong `ui-static/`, giữ nguyên class daisyUI. Màu primary `#0f766e`, font Inter (sans) và Noto Serif (tiêu đề).
- Trang công khai: Server Component, SSR/ISR cho SEO. Trang `/admin`: render phía client, TanStack Query.
- Gọi API qua một client dùng chung: gửi cookie (`credentials: 'include'`), gắn CSRF header, tự refresh khi gặp 401.
- Nội dung người dùng không bao giờ chèn bằng `dangerouslySetInnerHTML`, trừ `content_html` của bài viết (backend đã sanitize).
- Không dùng `@apply` với class màu daisyUI; dùng biến CSS `var(--color-*)`.

## Quy trình làm một tính năng

Xem `docs/agents/workflow.md`.

## Agent skills

### Issue tracker

Ticket và spec nằm trong GitHub Issues của `ternal-qtri/ternal-express`, thao tác bằng `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Dùng năm nhãn mặc định: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` ở gốc repo và ADR trong `docs/adr/`. See `docs/agents/domain.md`.
