"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
});

const noop = () => () => {};

/**
 * Ngày hôm nay theo giờ Việt Nam.
 * Trang công khai được cache (ISR) nên không render ngày ở server: trang cache từ hôm qua sẽ hiện sai ngày.
 * useSyncExternalStore trả chuỗi rỗng khi render ở server và lúc hydrate, rồi mới hiện ngày ở trình duyệt,
 * nên HTML hai bên khớp nhau (không lỗi hydration).
 */
export function TodayDate() {
    const text = useSyncExternalStore(
        noop,
        () => formatter.format(new Date()),
        () => "",
    );
    // Viết hoa chữ đầu: "thứ hai, 14/12/2026" → "Thứ hai, 14/12/2026"
    return <span className="inline-block min-w-40">{text.charAt(0).toUpperCase() + text.slice(1)}</span>;
}
