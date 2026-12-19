import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";

export const metadata: Metadata = {
    title: {
        default: "Quản trị",
        template: "%s - TernalExpress Admin",
    },
    // Trang quản trị không cho công cụ tìm kiếm đánh chỉ mục
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
    return <AdminShell>{children}</AdminShell>;
}
