import { createRouter } from "./framework/router.js";
import { categories } from "./app/catalog.js";
import "./app/pages/home-page.js";
import "./app/pages/products-page.js";
import "./app/pages/product-page.js";
import "./app/pages/contact-page.js";

const header = document.querySelector<HTMLElement>(".site-header");
const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const navigation = document.querySelector<HTMLElement>(".site-nav");
const productToggle = document.querySelector<HTMLButtonElement>(".nav-dropdown-toggle");
const productMenu = document.querySelector<HTMLElement>("#product-menu");

function setMenuOpen(open: boolean): void {
  header?.classList.toggle("menu-open", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
  if (!open) setProductMenuOpen(false);
}

function setProductMenuOpen(open: boolean): void {
  if (!productToggle || !productMenu) return;
  productToggle.setAttribute("aria-expanded", String(open));
  productMenu.hidden = !open;
}

// Dropdown links come from the catalog so the header never drifts from the product list.
if (productMenu) {
  productMenu.innerHTML =
    `<a href="#/products">Бүх бүтээгдэхүүн</a>` +
    categories.map((category) => `<a href="#/products/category/${category.id}">${category.name}</a>`).join("");
}

menuToggle?.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
productToggle?.addEventListener("click", () => setProductMenuOpen(productToggle.getAttribute("aria-expanded") !== "true"));
navigation?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
});
document.addEventListener("click", (event) => {
  if (event.target instanceof Node && !productToggle?.parentElement?.contains(event.target)) setProductMenuOpen(false);
});
header?.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (productToggle?.getAttribute("aria-expanded") === "true") {
    setProductMenuOpen(false);
    productToggle.focus();
  } else if (menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const page = document.querySelector<HTMLElement>("#page");
if (page) {
  createRouter({
    "/": "neq-home-page",
    "/products": "neq-products-page",
    "/products/category/:category": "neq-products-page",
    "/products/:slug": "neq-product-page",
    "/contact": "neq-contact-page",
  }).mount(page);

  function updateNavigation(): void {
    const path = window.location.hash.slice(1) || "/";
    document.querySelectorAll<HTMLAnchorElement>(".site-nav a").forEach((link) => {
      const href = link.hash.slice(1);
      // Dropdown links match exactly; the contact link also matches sub-paths.
      const active = link.closest(".dropdown-menu") ? path === href : path === href || path.startsWith(`${href}/`);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    // The "Бүтээгдэхүүн" button is underlined on every /products page.
    productToggle?.classList.toggle("current", path === "/products" || path.startsWith("/products/"));
    window.scrollTo(0, 0);
  }
  updateNavigation();
  window.addEventListener("hashchange", () => {
    setMenuOpen(false);
    updateNavigation();
    page.focus({ preventScroll: true });
  });
}

