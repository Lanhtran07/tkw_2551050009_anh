/**
 * faq.js
 * FAQ dùng <details>/<summary> gốc của trình duyệt (đã hỗ trợ bàn phím
 * sẵn), JS chỉ đảm bảo mỗi lúc chỉ một mục được mở.
 */

export function initFaq() {
    const items = document.querySelectorAll("#faq details");

    if (!items.length) {
        return;
    }

    items.forEach((item) => {
        item.addEventListener("toggle", () => {
            if (!item.open) {
                return;
            }

            items.forEach((other) => {
                if (other !== item && other.open) {
                    other.open = false;
                }
            });
        });
    });
}
