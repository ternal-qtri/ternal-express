"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ADMIN_NAV, findNavItem, isNavActive } from "@/lib/admin-nav";

/**
 * Khung trang admin: drawer của daisyUI, sidebar luôn mở từ màn hình lg, trên mobile mở bằng nút ☰.
 * Drawer điều khiển bằng một checkbox. Next chuyển trang không tải lại nên checkbox vẫn "đang mở";
 * vì vậy checkbox được điều khiển bằng state và đóng lại khi bấm một mục menu.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const current = findNavItem(pathname);

    return (
        <div className="drawer lg:drawer-open">
            <input id="admin-drawer" type="checkbox" className="drawer-toggle" checked={drawerOpen} onChange={(e) => setDrawerOpen(e.target.checked)} />

            <div className="drawer-content flex flex-col min-h-screen bg-base-200">
                <header className="navbar bg-base-100 border-b border-base-300 sticky top-0 z-20 px-4 gap-2">
                    <label htmlFor="admin-drawer" className="btn btn-ghost btn-square btn-sm lg:hidden" aria-label="Mở menu quản trị">
                        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                    <nav className="breadcrumbs text-sm flex-1 min-w-0" aria-label="Breadcrumb">
                        <ul>
                            <li>
                                <Link href="/admin">Quản trị</Link>
                            </li>
                            {current && <li aria-current="page">{current.label}</li>}
                        </ul>
                    </nav>
                    <Link href="/" target="_blank" className="btn btn-ghost btn-sm hidden sm:inline-flex">
                        Xem trang ↗
                    </Link>
                    {/* Menu tài khoản (avatar, đăng xuất) thêm ở BACKLOG 1.9 và 1.10 */}
                </header>

                <main className="p-4 md:p-6 flex flex-col gap-4">{children}</main>
            </div>

            <div className="drawer-side z-30">
                <label htmlFor="admin-drawer" aria-label="Đóng menu" className="drawer-overlay" />
                <aside className="bg-base-100 border-r border-base-300 min-h-full w-64 flex flex-col">
                    <Link href="/admin" className="h-16 flex items-center px-6 font-serif text-xl font-bold border-b border-base-300" onClick={() => setDrawerOpen(false)}>
                        <span className="text-primary">Ternal</span>Express
                        <span className="badge badge-xs badge-neutral ml-2 font-sans">Admin</span>
                    </Link>
                    <ul className="menu w-full p-3 gap-1">
                        {ADMIN_NAV.map((group, gi) => (
                            <AdminNavGroupView key={gi} group={group} pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
                        ))}
                    </ul>
                </aside>
            </div>
        </div>
    );
}

function AdminNavGroupView({
    group,
    pathname,
    onNavigate,
}: {
    group: (typeof ADMIN_NAV)[number];
    pathname: string;
    onNavigate: () => void;
}) {
    return (
        <>
            {group.title && <li className="menu-title mt-2">{group.title}</li>}
            {group.items.map((item) => {
                const active = isNavActive(pathname, item.href);
                return (
                    <li key={item.href}>
                        <Link href={item.href} className={active ? "menu-active" : undefined} aria-current={active ? "page" : undefined} onClick={onNavigate}>
                            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                {item.icon.map((d) => (
                                    <path key={d} strokeLinecap="round" strokeLinejoin="round" d={d} />
                                ))}
                            </svg>
                            {item.label}
                        </Link>
                    </li>
                );
            })}
        </>
    );
}
