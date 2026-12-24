import { defineComponent } from "../../framework/component.js";
import { createEffect, createSignal } from "../../framework/reactive.js";
import { products } from "../catalog.js";
import { contactBanner, pageStyles, phone, phoneLink, specsMarkup } from "../presentation.js";
function galleryMarkup(section, views) {
    const first = views[0];
    return `<section class="detail-section cabin-section" id="${section.id}" tabindex="-1">
    <div class="feature-layout" data-gallery>
      <figure class="cabin-photo">
        <img data-gallery-image src="${first.image.src}" alt="${first.image.alt}" width="${first.image.width}" height="${first.image.height}" loading="lazy" decoding="async">
        <figcaption>К-7М Стандарт · Үйлдвэрлэгчийн танилцуулгын зураг</figcaption>
      </figure>
      <div class="feature-panel cabin-panel">
        <h2>${section.title}</h2>
        <p>${section.description}</p>
        <div class="gallery-choices" role="group" aria-label="Кабины зураг сонгох">
          ${views.map((view, index) => `<button type="button" data-view="${index}" aria-pressed="${index === 0}"><span>${view.title}</span><span aria-hidden="true">→</span></button>`).join("")}
        </div>
        <div class="gallery-explanation" aria-live="polite">
          <h3 data-gallery-title>${first.title}</h3>
          <p data-gallery-description>${first.description}</p>
        </div>
      </div>
    </div>
  </section>`;
}
function sectionMarkup(section) {
    if (section.gallery?.length) {
        return galleryMarkup(section, section.gallery);
    }
    return `<section class="detail-section" id="${section.id}" tabindex="-1">
    <div class="${section.image ? "feature-layout" : "feature-text"}">
      ${section.image ? `<figure class="feature-photo"><img class="detail-image" src="${section.image.src}" alt="${section.image.alt}" width="${section.image.width}" height="${section.image.height}" loading="lazy" decoding="async"><figcaption>${section.image.caption ?? "Танилцуулгын зураг"}</figcaption></figure>` : ""}
      <div class="feature-panel"><h2>${section.title}</h2><p>${section.description}</p>
        ${section.fallback ? `<div class="media-fallback">${section.fallback}</div>` : ""}
        ${section.specs ? specsMarkup(section.specs) : ""}
      </div>
    </div>
  </section>`;
}
function setupGallery(root, views) {
    const gallery = root.querySelector("[data-gallery]");
    const image = gallery.querySelector("[data-gallery-image]");
    const title = gallery.querySelector("[data-gallery-title]");
    const description = gallery.querySelector("[data-gallery-description]");
    const buttons = gallery.querySelectorAll("[data-view]");
    const selected = createSignal(0);
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => selected.set(index));
        button.addEventListener("keydown", (event) => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
                return;
            event.preventDefault();
            const direction = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
            const next = (index + direction + views.length) % views.length;
            selected.set(next);
            buttons[next]?.focus();
        });
    });
    // Retain the same image, text nodes and controls throughout the interaction.
    return createEffect(() => {
        const index = selected();
        const view = views[index];
        image.src = view.image.src;
        image.alt = view.image.alt;
        image.width = view.image.width;
        image.height = view.image.height;
        title.textContent = view.title;
        description.textContent = view.description;
        buttons.forEach((button, buttonIndex) => {
            button.setAttribute("aria-pressed", String(buttonIndex === index));
        });
    });
}
defineComponent("neq-product-page", (root) => {
    const { routeParams } = root.host;
    const product = products.find((entry) => entry.slug === routeParams.slug);
    if (!product) {
        root.innerHTML = `${pageStyles}<section class="section"><h1>Техник олдсонгүй</h1><a href="#/products">Бүх техник →</a></section>`;
        return;
    }
    root.innerHTML = `
    ${pageStyles}
    <section class="section product-intro" id="overview" tabindex="-1">
      <p class="breadcrumb"><a href="#/">Нүүр</a> / <a href="#/products">Техник</a> / <a href="#/products/category/${product.category}">${product.type}</a></p>
      <div class="product-overview">
        <figure class="detail-figure">
          <div class="detail-visual ${product.category === "tractors" ? "contain" : ""}"><img src="${product.image}" alt="${product.brand} ${product.model}" fetchpriority="high"></div>
          <figcaption>Танилцуулгын зураг</figcaption>
        </figure>
        <div class="product-copy">
          <p class="brand-name">${product.brand}</p>
          <h1>${product.model}</h1>
          ${product.configuration ? `<p class="configuration">${product.configuration}</p>` : ""}
          ${specsMarkup(product.specs)}
          <p class="muted">Үнэ, бэлэн байдал болон иж бүрдлийг лавлана уу.</p>
          <div class="product-contact">
            <a class="button primary" href="${phoneLink}">${phone}</a>
            <a class="button outline" href="#/contact">Messenger мэдээлэл →</a>
          </div>
        </div>
      </div>
    </section>
    <nav class="section-menu" aria-label="Загварын мэдээлэл">
      <div class="section-menu-inner">
        <button type="button" data-section="overview" aria-current="location">Тойм</button>
        ${product.sections.map((section) => `<button type="button" data-section="${section.id}">${section.title}</button>`).join("")}
      </div>
    </nav>
    <div class="section detail-content">
      ${product.sections.map(sectionMarkup).join("")}
      <p class="source-links"><a href="${product.source}" target="_blank" rel="noopener noreferrer">Үйлдвэрлэгчийн мэдээлэл ↗</a>${product.specificationSource ? ` · <a href="${product.specificationSource}" target="_blank" rel="noopener noreferrer">Standard 1 үзүүлэлт ↗</a>` : ""}${product.mediaSource ? ` · <a href="${product.mediaSource}" target="_blank" rel="noopener noreferrer">К-7М Стандартын зураг, мэдээлэл ↗</a>` : ""}</p>
      ${contactBanner()}
    </div>`;
    const gallery = product.sections.find((section) => section.gallery?.length)?.gallery;
    const disposeGallery = gallery ? setupGallery(root, gallery) : undefined;
    const menu = root.querySelector(".section-menu");
    const buttons = Array.from(menu.querySelectorAll("[data-section]"));
    const sections = buttons.map((button) => root.getElementById(button.dataset.section));
    const activeSection = createSignal("overview");
    const disposeActiveSection = createEffect(() => {
        const id = activeSection();
        buttons.forEach((button) => {
            if (button.dataset.section === id)
                button.setAttribute("aria-current", "location");
            else
                button.removeAttribute("aria-current");
        });
    });
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            activeSection.set(sections[index].id);
            sections[index].scrollIntoView({ block: "start" });
        });
    });
    // Track the section beneath the sticky header and section navigator.
    let frame;
    function updateActiveSection() {
        frame = undefined;
        const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
        const threshold = headerHeight + menu.getBoundingClientRect().height + 24;
        let current = sections[0];
        for (const section of sections) {
            if (section.getBoundingClientRect().top <= threshold)
                current = section;
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            current = sections[sections.length - 1];
        }
        activeSection.set(current.id);
    }
    function scheduleUpdate() {
        if (frame === undefined)
            frame = window.requestAnimationFrame(updateActiveSection);
    }
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();
    return () => {
        disposeGallery?.();
        disposeActiveSection();
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", scheduleUpdate);
        if (frame !== undefined)
            window.cancelAnimationFrame(frame);
    };
});
