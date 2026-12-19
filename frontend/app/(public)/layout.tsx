import { PublicFooter } from "@/components/layout/PublicFooter";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { getMenuCategories } from "@/lib/categories";

/** Layout cho mọi trang công khai. Thư mục (public) không xuất hiện trên URL. */
export default async function PublicLayout({ children }: LayoutProps<"/">) {
    const categories = await getMenuCategories();

    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 btn btn-sm btn-primary z-50">
                Bỏ qua tới nội dung
            </a>
            <PublicHeader categories={categories} />
            <main id="main" className="max-w-7xl mx-auto px-4 py-6">
                {children}
            </main>
            <PublicFooter categories={categories} />
        </>
    );
}
