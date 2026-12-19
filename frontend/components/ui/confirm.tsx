"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type ConfirmOptions = {
    title: string;
    message?: string;
    /** Cảnh báo thêm, hiện trong khung vàng (ví dụ "Hành động này không thể hoàn tác") */
    warning?: string;
    confirmText?: string;
    cancelText?: string;
    /** true: nút xác nhận màu đỏ, dùng cho thao tác xóa */
    danger?: boolean;
};

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | null>(null);

/**
 * Một <dialog> dùng chung cho cả ứng dụng.
 * confirm() mở dialog và trả về Promise, Promise xong khi người dùng bấm nút, nhấn Esc hoặc bấm ra ngoài.
 */
export function ConfirmProvider({ children }: { children: React.ReactNode }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const resolveRef = useRef<((ok: boolean) => void) | null>(null);
    const [options, setOptions] = useState<ConfirmOptions | null>(null);

    const confirm = useCallback<ConfirmFn>((opts) => {
        // Nếu đang có hộp thoại mở dở thì coi như hủy hộp cũ
        resolveRef.current?.(false);
        // Sao chép để luôn là object mới: gọi lại với cùng object vẫn kích hoạt useEffect mở dialog
        setOptions({ ...opts });
        return new Promise<boolean>((resolve) => {
            resolveRef.current = resolve;
        });
    }, []);

    // Mở dialog sau khi nội dung mới đã render vào DOM
    useEffect(() => {
        if (options && !dialogRef.current?.open) dialogRef.current?.showModal();
    }, [options]);

    // Sự kiện close bắn ra cho mọi cách đóng: nút trong form method="dialog", phím Esc, bấm nền mờ
    const handleClose = () => {
        resolveRef.current?.(dialogRef.current?.returnValue === "confirm");
        resolveRef.current = null;
        if (dialogRef.current) dialogRef.current.returnValue = "";
    };

    return (
        <ConfirmContext.Provider value={confirm}>
            {children}
            <dialog ref={dialogRef} className="modal" onClose={handleClose} aria-labelledby="confirm-title">
                <form method="dialog" className="modal-box">
                    <h3 id="confirm-title" className="text-lg font-bold">
                        {options?.title}
                    </h3>
                    {options?.message && <p className="py-3 text-sm">{options.message}</p>}
                    {options?.warning && (
                        <div role="alert" className="alert alert-warning alert-soft text-sm">
                            {options.warning}
                        </div>
                    )}
                    <div className="modal-action">
                        <button value="cancel" className="btn btn-ghost">
                            {options?.cancelText ?? "Hủy"}
                        </button>
                        <button value="confirm" className={`btn ${options?.danger ? "btn-error" : "btn-primary"}`}>
                            {options?.confirmText ?? "Xác nhận"}
                        </button>
                    </div>
                </form>
                <form method="dialog" className="modal-backdrop">
                    <button value="cancel">Đóng</button>
                </form>
            </dialog>
        </ConfirmContext.Provider>
    );
}

/** const confirm = useConfirm(); if (await confirm({ title: "Xóa bài viết?", danger: true })) { ... } */
export function useConfirm(): ConfirmFn {
    const ctx = useContext(ConfirmContext);
    if (!ctx) throw new Error("useConfirm phải dùng bên trong <ConfirmProvider>");
    return ctx;
}
