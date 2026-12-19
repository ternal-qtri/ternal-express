/** Phần tử trong dãy số trang: số trang, hoặc dấu "…" cho đoạn bị ẩn. */
export type PageItem = number | "ellipsis";

/**
 * Tính dãy số trang để hiển thị, ví dụ trang 5/25 → [1, "ellipsis", 4, 5, 6, "ellipsis", 25].
 * Luôn có trang đầu, trang cuối và `siblings` trang hai bên trang hiện tại.
 * Độ dài kết quả cố định (2 * siblings + 5) khi đủ trang, để thanh phân trang không co giãn khi bấm.
 *
 * @param current trang hiện tại, đếm từ 1
 * @param total   tổng số trang
 */
export function pageRange(current: number, total: number, siblings = 1): PageItem[] {
    if (total <= 0) return [];
    const page = Math.min(Math.max(1, current), total);
    const slots = 2 * siblings + 5; // đầu + cuối + hiện tại + 2 bên + 2 dấu "…"

    if (total <= slots) return range(1, total);

    const showLeftEllipsis = page - siblings > 3;
    const showRightEllipsis = page + siblings < total - 2;

    if (!showLeftEllipsis) {
        // Gần đầu: 1 2 3 4 5 … 25
        return [...range(1, slots - 2), "ellipsis", total];
    }
    if (!showRightEllipsis) {
        // Gần cuối: 1 … 21 22 23 24 25
        return [1, "ellipsis", ...range(total - (slots - 3), total)];
    }
    return [1, "ellipsis", ...range(page - siblings, page + siblings), "ellipsis", total];
}

function range(from: number, to: number): number[] {
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}
