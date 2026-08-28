/**
 * pricing.js
 * Công tắc chuyển giữa giá tháng/năm. Số tiền được định dạng
 * bằng Intl.NumberFormat('vi-VN').
 */

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
});

export function initPricing() {
    const toggle = document.querySelector("#pricing-toggle");
    const amounts = document.querySelectorAll(".price-amount");
    const periods = document.querySelectorAll(".price-period");

    if (!toggle || !amounts.length) {
        return;
    }

    function render(isYearly) {
        toggle.setAttribute("aria-checked", String(isYearly));

        amounts.forEach((amount) => {
            const key = isYearly ? "yearly" : "monthly";
            const value = Number(amount.dataset[key]);

            if (Number.isNaN(value)) {
                return;
            }

            amount.textContent = currencyFormatter.format(value);
        });

        periods.forEach((period) => {
            period.textContent = isYearly ? "/ năm" : "/ tháng";
        });
    }

    toggle.addEventListener("click", () => {
        const isCurrentlyYearly = toggle.getAttribute("aria-checked") === "true";
        render(!isCurrentlyYearly);
    });

    render(false);
}
