/**
 * back-to-top.js
 * Hiển thị nút Back to Top khi người dùng cuộn trang.
 */

export function initBackToTop() {
    const button = document.querySelector("#back-to-top");

    if (!button) {
        return;
    }

    function updateVisibility() {
        const shouldShow = window.scrollY > 100;

        button.classList.toggle("is-visible", shouldShow);
        button.setAttribute("aria-hidden", String(!shouldShow));
    }

    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });

    window.addEventListener("scroll", updateVisibility, {
        passive: true,
    });

    updateVisibility();
}