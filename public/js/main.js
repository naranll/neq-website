import { createRouter } from "./framework/router.js";
import "./app/pages/home-page.js";
import "./app/pages/products-page.js";
import "./app/pages/product-page.js";
import "./app/pages/contact-page.js";
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
function setMenuOpen(open) {
    header?.classList.toggle("menu-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
}
menuToggle?.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
navigation?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement)
        setMenuOpen(false);
});
header?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
    }
});
const page = document.querySelector("#page");
if (page) {
    createRouter({
        "/": "neq-home-page",
        "/products": "neq-products-page",
        "/products/category/:category": "neq-products-page",
        "/products/:slug": "neq-product-page",
        "/contact": "neq-contact-page",
    }).mount(page);
    function updateNavigation() {
        const path = window.location.hash.slice(1) || "/";
        document.querySelectorAll(".site-nav a").forEach((link) => {
            const href = link.hash.slice(1);
            const active = href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
            if (active)
                link.setAttribute("aria-current", "page");
            else
                link.removeAttribute("aria-current");
        });
        window.scrollTo(0, 0);
    }
    updateNavigation();
    window.addEventListener("hashchange", () => {
        setMenuOpen(false);
        updateNavigation();
        page.focus({ preventScroll: true });
    });
}
