import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/EmptyState";

// title.template của admin/layout chỉ áp cho trang con, trang /admin cùng cấp với layout nên ghi đủ tiêu đề
export const metadata: Metadata = { title: { absolute: "Tổng quan - TernalExpress Admin" } };

// Trang giữ chỗ để xem layout admin; nội dung tổng quan làm ở BACKLOG 6.9 - 6.13
export default function AdminDashboardPage() {
    return (
        <>
            <div>
                <h1 className="text-2xl font-bold">Tổng quan</h1>
                <p className="text-sm text-base-content/60">Việc cần làm và số liệu trong 24 giờ qua.</p>
            </div>
            <div className="card bg-base-100 border border-base-300">
                <EmptyState title="Chưa có số liệu" description="Trang tổng quan sẽ hiển thị khi có dữ liệu bài viết và bình luận." />
            </div>
        </>
    );
}
