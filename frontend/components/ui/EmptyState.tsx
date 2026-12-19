type Props = {
    title: string;
    description?: string;
    /** Icon tùy chọn; mặc định là icon tài liệu */
    icon?: React.ReactNode;
    /** Nút hoặc link hành động, ví dụ <Link className="btn btn-primary btn-sm">Viết bài mới</Link> */
    action?: React.ReactNode;
};

/** Khối hiển thị khi danh sách không có dữ liệu. */
export function EmptyState({ title, description, icon, action }: Props) {
    return (
        <div className="flex flex-col items-center gap-2 py-16 text-center">
            {icon ?? (
                <svg className="size-12 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10l6 6v8a2 2 0 0 1-2 2zM7 9h5M7 13h10M7 17h6" />
                </svg>
            )}
            <p className="font-medium">{title}</p>
            {description && <p className="text-sm text-base-content/60">{description}</p>}
            {action && <div className="mt-2">{action}</div>}
        </div>
    );
}
