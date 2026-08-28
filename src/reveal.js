/**
 * reveal.js
 * Hiệu ứng lộ dần (fade + trượt lên) khi từng section cuộn vào khung nhìn.
 * Nếu người dùng bật prefers-reduced-motion, bỏ qua hiệu ứng và hiển thị
 * nội dung ngay lập tức.
 */

export function initReveal() {
    const sections = document.querySelectorAll("main > section");

    if (!sections.length) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            root: null,
            threshold: 0.15,
        }
    );

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}
