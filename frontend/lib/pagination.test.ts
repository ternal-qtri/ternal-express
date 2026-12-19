import { describe, expect, it } from "vitest";
import { pageRange } from "./pagination";

describe("pageRange", () => {
    it("không có trang nào thì trả mảng rỗng", () => {
        expect(pageRange(1, 0)).toEqual([]);
    });

    it("ít trang thì hiện hết, không có dấu …", () => {
        expect(pageRange(1, 1)).toEqual([1]);
        expect(pageRange(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    it("ở gần đầu chỉ có … bên phải", () => {
        expect(pageRange(1, 25)).toEqual([1, 2, 3, 4, 5, "ellipsis", 25]);
        expect(pageRange(4, 25)).toEqual([1, 2, 3, 4, 5, "ellipsis", 25]);
    });

    it("ở giữa có … hai bên", () => {
        expect(pageRange(5, 25)).toEqual([1, "ellipsis", 4, 5, 6, "ellipsis", 25]);
    });

    it("ở gần cuối chỉ có … bên trái", () => {
        expect(pageRange(22, 25)).toEqual([1, "ellipsis", 21, 22, 23, 24, 25]);
        expect(pageRange(25, 25)).toEqual([1, "ellipsis", 21, 22, 23, 24, 25]);
    });

    it("độ dài không đổi khi đủ nhiều trang, để thanh phân trang không giật", () => {
        for (let p = 1; p <= 25; p++) expect(pageRange(p, 25)).toHaveLength(7);
    });

    it("trang ngoài khoảng hợp lệ được kéo về trang đầu / cuối", () => {
        expect(pageRange(0, 25)).toEqual(pageRange(1, 25));
        expect(pageRange(99, 25)).toEqual(pageRange(25, 25));
    });

    it("siblings = 2 thì hiện 2 trang mỗi bên", () => {
        expect(pageRange(10, 30, 2)).toEqual([1, "ellipsis", 8, 9, 10, 11, 12, "ellipsis", 30]);
    });
});
