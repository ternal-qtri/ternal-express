export type AdminNavItem = {
    href: string;
    label: string;
    /** Các đường path SVG (viewBox 24x24, nét 2px) lấy từ ui-static */
    icon: string[];
};

export type AdminNavGroup = { title?: string; items: AdminNavItem[] };

/**
 * Menu sidebar admin, đồng thời là bảng nhãn cho breadcrumb.
 * shortcut: mọi vai trò đều thấy đủ menu; ẩn nhóm "Hệ thống" với EDITOR khi có phân quyền ở BACKLOG 1.11.
 */
export const ADMIN_NAV: AdminNavGroup[] = [
    {
        items: [{ href: "/admin", label: "Tổng quan", icon: ["M4 5h6v6H4zM14 5h6v4h-6zM14 13h6v6h-6zM4 15h6v4H4z"] }],
    },
    {
        title: "Nội dung",
        items: [
            { href: "/admin/articles", label: "Bài viết", icon: ["M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10l6 6v8a2 2 0 0 1-2 2zM7 9h5M7 13h10M7 17h6"] },
            { href: "/admin/categories", label: "Danh mục", icon: ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"] },
        ],
    },
    {
        title: "Cộng đồng",
        items: [
            { href: "/admin/comments", label: "Bình luận", icon: ["M8 10h8M8 14h5M21 12c0 4.4-4 8-9 8a9.8 9.8 0 0 1-4-.8L3 20l1.3-3.9A7.6 7.6 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"] },
            { href: "/admin/reports", label: "Báo cáo vi phạm", icon: ["M5 21V4m0 0h11l-2 4 2 4H5"] },
        ],
    },
    {
        title: "Hệ thống",
        items: [
            { href: "/admin/moderation-logs", label: "Kiểm duyệt AI", icon: ["M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z", "m9 12 2 2 4-4"] },
            { href: "/admin/users", label: "Người dùng", icon: ["M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8"] },
        ],
    },
];

const ALL_ITEMS = ADMIN_NAV.flatMap((g) => g.items);

/** "/admin" chỉ khớp chính nó; mục khác khớp cả trang con, ví dụ /admin/articles/123 thuộc "Bài viết". */
export function isNavActive(pathname: string, href: string): boolean {
    return href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Mục menu ứng với đường dẫn hiện tại, dùng làm phần cuối breadcrumb. */
export function findNavItem(pathname: string): AdminNavItem | undefined {
    return ALL_ITEMS.find((item) => isNavActive(pathname, item.href));
}
