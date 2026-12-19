import Link from "next/link";
import { pageRange } from "@/lib/pagination";

type Props = {
    /** Trang hiện tại, đếm từ 1 */
    page: number;
    totalPages: number;
    /** Dựng URL cho một trang, ví dụ (p) => `/thoi-su?page=${p}` */
    hrefFor: (page: number) => string;
    className?: string;
};

/**
 * Thanh phân trang dùng link thật (?page=), nên công cụ tìm kiếm đi theo được và tải lại trang không mất vị trí.
 * Không dùng hook nên chạy được cả trong Server Component lẫn Client Component.
 */
export function Pagination({ page, totalPages, hrefFor, className = "" }: Props) {
    if (totalPages <= 1) return null;

    return (
        <nav aria-label="Phân trang" className={`join ${className}`}>
            <PageLink page={page - 1} disabled={page <= 1} hrefFor={hrefFor} label="Trang trước">
                «
            </PageLink>
            {pageRange(page, totalPages).map((item, i) =>
                item === "ellipsis" ? (
                    <span key={`e${i}`} className="join-item btn btn-sm btn-disabled" aria-hidden="true">
                        …
                    </span>
                ) : (
                    <Link
                        key={item}
                        href={hrefFor(item)}
                        className={`join-item btn btn-sm ${item === page ? "btn-active" : ""}`}
                        aria-current={item === page ? "page" : undefined}
                    >
                        {item}
                    </Link>
                ),
            )}
            <PageLink page={page + 1} disabled={page >= totalPages} hrefFor={hrefFor} label="Trang sau">
                »
            </PageLink>
        </nav>
    );
}

function PageLink(props: {
    page: number;
    disabled: boolean;
    hrefFor: (page: number) => string;
    label: string;
    children: React.ReactNode;
}) {
    if (props.disabled) {
        return (
            <span className="join-item btn btn-sm btn-disabled" aria-disabled="true" aria-label={props.label}>
                {props.children}
            </span>
        );
    }
    return (
        <Link href={props.hrefFor(props.page)} className="join-item btn btn-sm" aria-label={props.label}>
            {props.children}
        </Link>
    );
}
