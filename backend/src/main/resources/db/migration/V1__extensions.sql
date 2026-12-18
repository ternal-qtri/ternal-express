-- Extension dùng cho tìm kiếm ở các giai đoạn sau.
-- unaccent: bỏ dấu tiếng Việt khi tìm kiếm (BACKLOG 3.16).
-- pg_trgm: so khớp gần đúng, index trigram cho tìm theo tiêu đề / tên.
create extension if not exists unaccent;
create extension if not exists pg_trgm;
