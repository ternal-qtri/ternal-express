import Link from "next/link";
import type { MenuCategory } from "@/lib/categories";
import { CategoryNav, MobileCategoryMenu } from "./CategoryNav";
import { TodayDate } from "./TodayDate";

function SearchIcon({ className }: { className: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="m20 20-3.5-3.5" />
        </svg>
    );
}

/** Top bar + header + thanh danh mục của trang công khai (theo ui-static/index.html). */
export function PublicHeader({ categories }: { categories: MenuCategory[] }) {
    return (
        <>
            <div className="hidden md:block border-b border-base-200 text-xs text-base-content/70">
                <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between">
                    <TodayDate />
                    <div className="flex gap-4">
                        <Link href="/#latest" className="link link-hover">
                            Mới nhất
                        </Link>
                        <Link href="/search" className="link link-hover">
                            Tìm kiếm nâng cao
                        </Link>
                    </div>
                </div>
            </div>

            <header className="max-w-7xl mx-auto px-4">
                <div className="navbar px-0 min-h-16 gap-2">
                    <div className="navbar-start gap-1">
                        <MobileCategoryMenu categories={categories} />
                        <Link href="/" className="flex items-baseline gap-0.5 font-serif text-2xl md:text-3xl font-bold tracking-tight" aria-label="TernalExpress - Trang chủ">
                            <span className="text-primary">Ternal</span>
                            <span>Express</span>
                        </Link>
                    </div>

                    <div className="navbar-end gap-2 flex-1">
                        {/* Form GET thường: chạy được cả khi JavaScript chưa tải xong */}
                        <form action="/search" method="get" role="search" className="hidden sm:block w-full max-w-xs">
                            <label className="input input-sm w-full">
                                <SearchIcon className="size-4 opacity-60" />
                                <input type="search" name="q" placeholder="Tìm kiếm tin tức..." aria-label="Tìm kiếm tin tức" />
                            </label>
                        </form>
                        <Link href="/search" className="btn btn-ghost btn-square btn-sm sm:hidden" aria-label="Tìm kiếm">
                            <SearchIcon className="size-5" />
                        </Link>
                        {/* shortcut: luôn hiện nút Đăng nhập, đổi thành avatar + menu khi có GET /me ở BACKLOG 1.9 */}
                        <Link href="/login" className="btn btn-primary btn-sm">
                            Đăng nhập
                        </Link>
                    </div>
                </div>
            </header>

            <CategoryNav categories={categories} />
        </>
    );
}
