const STORAGE_KEY = "theme";

function getStoredTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
        return null;
    }
}

function setStoredTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
        // localStorage có thể không khả dụng.
    }
}

function applyTheme(theme, button) {
    const isDark = theme === "dark";

    document.documentElement.classList.toggle("dark", isDark);

    if (button) {
        button.setAttribute("aria-pressed", String(isDark));
    }
}

export function initTheme() {
    const button = document.querySelector("#dark-mode-toggle");

    /*
     * Nếu người dùng đã từng chọn theme:
     * -> lấy theme đó.
     *
     * Nếu chưa từng chọn:
     * -> mặc định LIGHT.
     *
     * Không dùng prefers-color-scheme.
     */
    const storedTheme = getStoredTheme();

    const initialTheme =
        storedTheme === "dark"
            ? "dark"
            : "light";

    applyTheme(initialTheme, button);

    if (!button) {
        return;
    }

    button.addEventListener("click", () => {
        const currentIsDark =
            document.documentElement.classList.contains("dark");

        const nextTheme = currentIsDark
            ? "light"
            : "dark";

        applyTheme(nextTheme, button);
        setStoredTheme(nextTheme);
    });
}

