/**
 * nav.js
 * Toàn bộ logic liên quan đến thanh điều hướng:
 * - Menu mobile: aria-expanded, đóng bằng ESC, đóng bằng bấm ra ngoài.
 * - Đổi trạng thái navbar khi cuộn, dùng IntersectionObserver.
 */

function initMobileMenu() {
    const toggle = document.querySelector("#mobile-menu-toggle");
    const menu = document.querySelector("#mobile-menu");

    if (!toggle || !menu) {
        return;
    }

    function openMenu() {
        menu.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu({ focusToggle = false } = {}) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");

        if (focusToggle) {
            toggle.focus();
        }
    }

    function isOpen() {
        return toggle.getAttribute("aria-expanded") === "true";
    }

    toggle.addEventListener("click", () => {
        if (isOpen()) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen()) {
            closeMenu({ focusToggle: true });
        }
    });

    document.addEventListener("click", (event) => {
        if (!isOpen()) {
            return;
        }

        const clickedInsideMenu = menu.contains(event.target);
        const clickedToggle = toggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768 && isOpen()) {
            closeMenu();
        }
    });
}

function initNavbarScroll() {
    const header = document.querySelector("header");
    const sentinel = document.querySelector("#nav-sentinel");

    if (!header || !sentinel) {
        return;
    }

    const observer = new IntersectionObserver(
        ([entry]) => {
            header.classList.toggle("is-scrolled", !entry.isIntersecting);
        },
        {
            root: null,
            threshold: 0,
        }
    );

    observer.observe(sentinel);
}

export function initNav() {
    initMobileMenu();
    initNavbarScroll();
}
