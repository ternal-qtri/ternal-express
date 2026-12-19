import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import { ConfirmProvider } from "@/components/ui/confirm";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

// next/font tải font lúc build và tự phục vụ, trình duyệt người đọc không gọi tới Google
const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin", "vietnamese"],
    weight: ["400", "500", "600", "700"],
});

const notoSerif = Noto_Serif({
    variable: "--font-noto-serif",
    subsets: ["latin", "vietnamese"],
    weight: ["600", "700"],
});

export const metadata: Metadata = {
    title: {
        default: "TernalExpress - Tin tức 24h",
        template: "%s - TernalExpress",
    },
    description: "TernalExpress: tin tức thời sự, thế giới, kinh doanh, khoa học, thể thao cập nhật liên tục.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="vi" data-theme="light" className={`${inter.variable} ${notoSerif.variable}`}>
            <body className="bg-base-100 font-sans text-base-content antialiased">
                <ToastProvider>
                    <ConfirmProvider>{children}</ConfirmProvider>
                </ToastProvider>
            </body>
        </html>
    );
}
