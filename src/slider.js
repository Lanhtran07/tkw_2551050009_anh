/**
 * slider.js
 * Slider cảm nhận tự viết (không dùng thư viện ngoài).
 * Slide đang ẩn được gắn thuộc tính "inert" để không nhận
 * focus/thao tác từ bàn phím hay trình đọc màn hình.
 */

export function initSlider() {
    const root = document.querySelector("#testimonial-slider");
    const track = document.querySelector("#testimonial-track");
    const prevBtn = document.querySelector("#testimonial-prev");
    const nextBtn = document.querySelector("#testimonial-next");
    const dots = Array.from(document.querySelectorAll(".testimonial-slider__dot"));

    if (!root || !track || !prevBtn || !nextBtn || !dots.length) {
        return;
    }

    const slides = Array.from(track.children);
    let currentIndex = 0;

    function goTo(index) {
        currentIndex = (index + slides.length) % slides.length;

        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        slides.forEach((slide, i) => {
            const isActive = i === currentIndex;

            slide.setAttribute("aria-hidden", String(!isActive));

            if (isActive) {
                slide.removeAttribute("inert");
            } else {
                slide.setAttribute("inert", "");
            }
        });

        dots.forEach((dot, i) => {
            dot.setAttribute("aria-selected", String(i === currentIndex));
        });
    }

    prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
    nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const target = Number(dot.dataset.goto);

            if (!Number.isNaN(target)) {
                goTo(target);
            }
        });
    });

    root.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(currentIndex + 1);
        }
    });

    goTo(0);
}
