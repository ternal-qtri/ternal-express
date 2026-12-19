import Link from "next/link";
import type { MenuCategory } from "@/lib/categories";

export function PublicFooter({ categories }: { categories: MenuCategory[] }) {
    return (
        <footer className="bg-base-200 mt-12">
            <div className="footer sm:footer-horizontal max-w-7xl mx-auto px-4 py-10 text-sm">
                <aside>
                    <Link href="/" className="font-serif text-2xl font-bold">
                        <span className="text-primary">Ternal</span>Express
                    </Link>
                    <p className="text-base-content/70 max-w-xs">
                        Dự án học tập: trang tin tức xây dựng với Spring Boot, Next.js, PostgreSQL, Elasticsearch và Redis.
                    </p>
                </aside>
                <nav>
                    <h6 className="footer-title">Danh mục</h6>
                    {categories.slice(0, 4).map((c) => (
                        <Link key={c.slug} href={`/${c.slug}`} className="link link-hover">
                            {c.name}
                        </Link>
                    ))}
                </nav>
                <nav>
                    <h6 className="footer-title">Tài khoản</h6>
                    <Link href="/login" className="link link-hover">
                        Đăng nhập
                    </Link>
                    <Link href="/register" className="link link-hover">
                        Đăng ký
                    </Link>
                    <Link href="/account/profile" className="link link-hover">
                        Trang cá nhân
                    </Link>
                </nav>
            </div>
            <div className="border-t border-base-300 text-center text-xs text-base-content/60 py-4">
                © 2026 TernalExpress. Nội dung chỉ mang tính minh họa.
            </div>
        </footer>
    );
}
