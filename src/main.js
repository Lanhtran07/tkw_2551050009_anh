/**
 * main.js
 * Chỉ import và khởi tạo các module. Không chứa logic nghiệp vụ.
 */

import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initFaq } from "./faq.js";
import { initPricing } from "./pricing.js";
import { initSlider } from "./slider.js";
import { initReveal } from "./reveal.js";
import { initBackToTop } from "./backtotop.js";

initTheme();
initNav();
initFaq();
initPricing();
initSlider();
initReveal();
initBackToTop();
