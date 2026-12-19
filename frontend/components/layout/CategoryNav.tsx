"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuCategory } from "@/lib/categories";

/** Trang bài viết có URL /{danh-muc}/{slug}-{id} nên cũng tô sáng danh mục chứa bài. */
function isActive(pathname: string, slug: string) {
    return pathname === `/${slug}` || pathname.startsWith(`/${slug}/`);
}

/** Thanh danh mục ngang, dính lên đầu trang khi cuộn. */
export function CategoryNav({ categories }: { categories: MenuCategory[] }) {
    const pathname = usePathname();
    const onHome = pathname === "/";

    return (
        <nav className="sticky top-0 z-20 bg-base-100/95 backdrop-blur border-y border-base-200" aria-label="Danh mục">
            <div className="max-w-7xl mx-auto px-4">
                <ul className="flex gap-6 overflow-x-auto no-scrollbar whitespace-nowrap text-sm font-medium h-11 items-center">
                    <li>
                        <Link href="/" className={onHome ? "text-primary" : "hover:text-primary"} aria-current={onHome ? "page" : undefined} title="Trang chủ">
                            <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" />
                            </svg>
                            <span className="sr-only">Trang chủ</span>
                        </Link>
                    </li>
                    {categories.map((c) => {
                        const active = isActive(pathname, c.slug);
                        return (
                            <li key={c.slug}>
                                <Link href={`/${c.slug}`} className={active ? "text-primary" : "hover:text-primary"} aria-current={active ? "page" : undefined}>
                                    {c.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}

/** Menu danh mục dạng thả xuống cho màn hình nhỏ. */
export function MobileCategoryMenu({ categories }: { categories: MenuCategory[] }) {
    // Dropdown của daisyUI mở khi có focus. Next chuyển trang không tải lại nên focus còn nằm trong menu
    // và menu vẫn mở; bỏ focus khi bấm link để menu đóng lại.
    const closeMenu = () => (document.activeElement as HTMLElement | null)?.blur();

    return (
        <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-square" aria-label="Mở menu danh mục">
                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box z-30 mt-2 w-56 p-2 shadow-lg border border-base-200">
                {categories.map((c) => (
                    <li key={c.slug}>
                        <Link href={`/${c.slug}`} onClick={closeMenu}>
                            {c.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
