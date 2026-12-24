import { defineComponent } from "../../framework/component.js";
import { categories, products } from "../catalog.js";
import { categoryLinks, contactBanner, pageStyles, productCard } from "../presentation.js";

defineComponent("neq-products-page", (root) => {
  const { routeParams } = root.host as HTMLElement & { routeParams: Record<string, string> };
  const category = categories.find((entry) => entry.id === routeParams.category);
  if (routeParams.category && !category) {
    root.innerHTML = `${pageStyles}<section class="section"><h1>Ангилал олдсонгүй</h1><a href="#/products">Бүх техник →</a></section>`;
    return;
  }
  const selected = category ? products.filter((product) => product.category === category.id) : products;
  root.innerHTML = `
    ${pageStyles}
    <section class="section page-intro">
      <p class="breadcrumb"><a href="#/">Нүүр</a> / Техник</p>
      <h1>Хөдөө аж ахуйн техник</h1>
      ${categoryLinks(category?.id, true)}
    </section>
    <section class="section featured">
      <div class="section-heading"><h2>${category?.name ?? "Бүх загвар"}</h2><p aria-live="polite">${selected.length} загвар</p></div>
      ${selected.length ? `<div class="product-grid">${selected.map(productCard).join("")}</div><p class="media-caption">Зургууд танилцуулгын зориулалттай.</p>` : `<div class="empty"><h3>Загварын мэдээлэл бэлтгэж байна</h3><p>Энэ ангиллын техникийн талаар бидэнтэй холбогдоорой.</p><div class="actions"><a class="button primary" href="#/contact">Холбоо барих →</a><a class="button outline" href="#/products">Бүх техник үзэх</a></div></div>`}
    </section>
    <div class="section">${contactBanner()}</div>`;
});

