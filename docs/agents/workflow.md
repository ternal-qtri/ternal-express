# Quy trình làm việc với AI

Bộ skill `mattpocock-skills` được cài ở phạm vi dự án (`.claude/settings.json`), nên ai clone repo về cũng có. Tài liệu này nói **dùng skill nào, lúc nào**. Nguyên tắc chung: quy trình nặng chỉ dành cho việc khó; việc nhỏ thì nói thẳng yêu cầu.

## Chọn cách làm theo cỡ việc

| Cỡ việc | Ví dụ | Cách làm |
|---|---|---|
| Nhỏ | Sửa chữ, đổi class CSS, thêm một field hiển thị | Nói thẳng yêu cầu, không cần skill |
| Một ticket | Một dòng trong `docs/BACKLOG.md`, một issue | Phiên mới → `/implement #<số issue>` (tự chạy `tdd` và `code-review`) |
| Cả giai đoạn | Giai đoạn 1: xác thực và người dùng | Vòng đầy đủ ở dưới |
| Hạ tầng, cấu hình | Docker Compose, CI, Flyway (giai đoạn 0) | Nói thẳng yêu cầu; TDD không hợp với việc cấu hình |

## Vòng đầy đủ cho một giai đoạn

1. **`/grill-with-docs`** + mô tả giai đoạn (ví dụ: "Giai đoạn 1 trong docs/BACKLOG.md: xác thực và người dùng").
   - AI hỏi dồn từng câu một tới khi mọi nhánh đều rõ: refresh token sống bao lâu, khóa tài khoản thì bình luận cũ ra sao, liên kết Google theo email nào...
   - Trả lời ngắn là được. Câu nào chưa có ý kiến, nói "bạn đề xuất đi" rồi duyệt.
   - Thuật ngữ được chốt sẽ ghi vào `GLOSSARY.md`; quyết định khó đảo ngược ghi thành ADR trong `docs/adr/`.
2. **`/to-spec`**: gói cuộc trao đổi thành một issue spec trên GitHub. Đọc lại và sửa trực tiếp trên GitHub nếu cần.
3. **`/to-tickets`**: tách spec thành các issue **lát dọc** (migration → API → UI → test cho một chức năng), mỗi issue ghi rõ bị chặn bởi issue nào. Duyệt độ chia trước khi AI đăng.
4. **Với từng issue, mở một phiên mới** (context sạch, rẻ và chính xác hơn) rồi gõ **`/implement #<số issue>`**:
   - AI thống nhất với bạn **ranh giới test** (seam) trước, rồi làm vòng đỏ → xanh bằng skill `tdd`.
   - Xong thì chạy `code-review` hai trục: đúng chuẩn trong `CLAUDE.md` và đúng spec.
   - AI **không commit** (quy tắc trong `CLAUDE.md`), mà đưa danh sách lệnh. Commit message nên có `Closes #<số issue>` để GitHub tự đóng issue.
5. **Cuối giai đoạn**: **`/retro`** để AI đề xuất cải thiện môi trường làm việc (quy ước còn thiếu trong `CLAUDE.md`, kiểm tra tự động nên thêm). Đánh dấu ✓ các dòng trong `docs/BACKLOG.md`.

## Skill dùng theo tình huống

| Tình huống | Skill |
|---|---|
| Lỗi khó, test đỏ không rõ lý do, chậm bất thường | Nói "dùng diagnosing-bugs" + mô tả lỗi |
| Bắt đầu học công nghệ mới (Redis ở giai đoạn 6, Elasticsearch ở giai đoạn 7) | **`/teach`** Redis cho TernalExpress. Nên chạy trong một thư mục riêng ngoài repo, ví dụ `~/learning/redis`, vì skill tạo nhiều file bài học |
| Câu trả lời của AI khó hiểu | **`/wait-what`** |
| Phiên làm việc quá dài, muốn sang phiên mới mà không mất mạch | **`/handoff`** |
| Cần tự làm trên dịch vụ ngoài (Google OAuth console, Cloudinary, GitHub secrets) | Nói "dùng wizard" để AI sinh script hướng dẫn từng bước |
| Vài tuần một lần, khi code đã nhiều | **`/improve-codebase-architecture`** tìm chỗ nên gom module cho gọn |
| Không biết dùng skill nào | **`/ask-matt`** + mô tả tình huống |

Không dùng: `/triage` (chỉ cần khi có người ngoài mở issue), `/wayfinder` và `/implement-spec` (dành cho việc quá lớn hoặc nhiều agent song song, tốn chi phí), `/prototype` (đã có `ui-static/`).

## Mẹo để có kết quả tốt

- **Một issue, một phiên.** Context càng sạch, AI càng ít nhầm. Đừng làm 5 issue trong một phiên dài.
- **Duyệt ranh giới test trước khi AI viết code.** Đây là chỗ bạn kiểm soát chất lượng nhiều nhất với ít công nhất.
- **Đọc diff trước khi commit**, ít nhất phần service và migration. Thấy AI làm sai thì ghi vào `docs/ai-workflow.md` (lỗi gì, phát hiện thế nào). Đây là tư liệu tốt khi phỏng vấn.
- **Quy ước lặp lại nhiều lần thì đưa vào `CLAUDE.md`**, đừng nhắc lại trong từng phiên.
