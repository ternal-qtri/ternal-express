"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

type ToastType = "success" | "error" | "info" | "warning";

type ToastItem = { id: number; type: ToastType; message: string };

type ToastApi = {
    success: (message: string) => void;
    error: (message: string) => void;
    info: (message: string) => void;
    warning: (message: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

const DURATION_MS = 4000;
const MAX_VISIBLE = 4;

// Viết sẵn tên class để Tailwind quét thấy; ghép chuỗi động `alert-${type}` sẽ bị bỏ khi build
const ALERT_CLASS: Record<ToastType, string> = {
    success: "alert-success",
    error: "alert-error",
    info: "alert-info",
    warning: "alert-warning",
};

/** Bọc ứng dụng một lần ở root layout. Mọi component con gọi useToast() để hiện thông báo. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextId = useRef(0);

    const dismiss = useCallback((id: number) => {
        setToasts((list) => list.filter((t) => t.id !== id));
    }, []);

    const show = useCallback(
        (type: ToastType, message: string) => {
            const id = nextId.current++;
            // Giữ tối đa MAX_VISIBLE thông báo, bỏ cái cũ nhất
            setToasts((list) => [...list, { id, type, message }].slice(-MAX_VISIBLE));
            setTimeout(() => dismiss(id), DURATION_MS);
        },
        [dismiss],
    );

    const api = useMemo<ToastApi>(
        () => ({
            success: (m) => show("success", m),
            error: (m) => show("error", m),
            info: (m) => show("info", m),
            warning: (m) => show("warning", m),
        }),
        [show],
    );

    return (
        <ToastContext.Provider value={api}>
            {children}
            {/* aria-live: trình đọc màn hình đọc thông báo mới mà không cần chuyển focus */}
            <div className="toast toast-end z-50" aria-live="polite">
                {toasts.map((t) => (
                    <div key={t.id} role={t.type === "error" ? "alert" : "status"} className={`alert ${ALERT_CLASS[t.type]}`}>
                        <span>{t.message}</span>
                        <button type="button" className="btn btn-ghost btn-xs" aria-label="Đóng thông báo" onClick={() => dismiss(t.id)}>
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

/** const toast = useToast(); toast.success("Đã lưu bài viết"); */
export function useToast(): ToastApi {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast phải dùng bên trong <ToastProvider>");
    return ctx;
}
