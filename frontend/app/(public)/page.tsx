import { EmptyState } from "@/components/ui/EmptyState";

// Nội dung trang chủ (tin chính, tin phụ, khối danh mục) làm ở BACKLOG 3.2
export default function HomePage() {
    return <EmptyState title="Chưa có bài viết" description="Trang chủ sẽ hiển thị tin mới nhất khi có API bài viết." />;
}
