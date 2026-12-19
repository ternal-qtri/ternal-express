export type MenuCategory = { name: string; slug: string };

/**
 * Danh mục hiện trên menu, theo thứ tự.
 * shortcut: đang ghi cứng, đổi thân hàm thành gọi API danh mục công khai ở BACKLOG 2.8 (chỗ gọi giữ nguyên).
 */
export async function getMenuCategories(): Promise<MenuCategory[]> {
    return [
        { name: "Thời sự", slug: "thoi-su" },
        { name: "Thế giới", slug: "the-gioi" },
        { name: "Kinh doanh", slug: "kinh-doanh" },
        { name: "Khoa học", slug: "khoa-hoc" },
        { name: "Số hóa", slug: "so-hoa" },
        { name: "Thể thao", slug: "the-thao" },
        { name: "Giải trí", slug: "giai-tri" },
        { name: "Sức khỏe", slug: "suc-khoe" },
        { name: "Giáo dục", slug: "giao-duc" },
        { name: "Du lịch", slug: "du-lich" },
    ];
}
