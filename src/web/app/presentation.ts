import { categories, type Product } from "./catalog.js";

export const pageStyles = '<link rel="stylesheet" href="/css/components.css">';
export const phone = "+976 8810-6336";
export const phoneLink = "tel:+97688106336";

export function categoryLinks(active = "", includeAll = false): string {
  return (`
    <nav class="categories" aria-label="Техникийн ангилал">
      ${includeAll ? `<a class="category ${active === "" ? "selected" : ""}" href="#/products" ${active === "" ? 'aria-current="page"' : ""}>Бүх техник</a>` : ""}
      ${categories.map((category) => `
        <a class="category ${active === category.id ? "selected" : ""} ${category.id === "hay" ? "secondary" : ""}"
           href="#/products/category/${category.id}" ${active === category.id ? 'aria-current="page"' : ""}>
          <span>${category.name}</span><span aria-hidden="true">↗</span>
        </a>
      `).join("")}
    </nav>`);
}

export function specsMarkup(specs: Product["specs"]): string {
  return `<dl class="specs">${specs.map(([label, value]) => `
    <div><dt>${label}</dt><dd>${value}</dd></div>
  `).join("")}</dl>`;
}

export function productCard(product: Product): string {
  return `
    <a class="product-card" href="#/products/${product.slug}">
      <div class="card-image ${product.category === "tractors" ? "contain" : ""}">
        <img src="${product.cardImage}" alt="${product.brand} ${product.model}" loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <p class="brand-name">${product.brand}</p>
        <h3>${product.model}</h3>
        <p class="product-type">${product.type}</p>
        ${specsMarkup(product.specs)}
        <span class="text-link">Дэлгэрэнгүй <span aria-hidden="true">→</span></span>
      </div>
    </a>`;
}

export function servicesMarkup(): string {
  return `
    <div class="service-grid">
      <article><h3>Техник, тоног төхөөрөмжийн импорт</h3><p>ОХУ, БНХАУ-аас хөдөө аж ахуйн техник нийлүүлнэ.</p></article>
      <article><h3>Зөвлөгөө</h3><p>Хөдөө аж ахуйн салбарт үйл ажиллагаа эхлүүлж буй байгууллагуудад зөвлөгөө өгнө.</p></article>
    </div>`;
}

export function contactBanner(): string {
  return `<section class="contact-banner"><div><h2>Техник сонгоход тусалъя</h2><p>Үнэ, нийлүүлэлт болон иж бүрдлийн талаар лавлана уу.</p></div>
    <div class="actions"><a class="button primary" href="${phoneLink}">Утсаар холбогдох</a><a class="button outline" href="#/contact">Холбоо барих →</a></div></section>`;
}

