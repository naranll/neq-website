import { defineComponent } from "../../framework/component.js";
import { createEffect, createSignal } from "../../framework/reactive.js";
import { categories, products } from "../catalog.js";
import { pageStyles, productCard, servicesMarkup, } from "../presentation.js";
const slides = [
    {
        src: "/img/tractor+vrlvvr.jpg",
        small: "/img/tractor+vrlvvr.jpg",
        smallWidth: 780,
        alt: "Талбайд ажиллаж буй KIROVETS трактор",
        width: 1200,
        height: 600,
        // SAMPLE copy taken from the owner's example. Confirm model, power and wording
        // with the company before publishing (docs/discovery/company-facts.md).
        name: "K-743",
        info: "435 морины хүчин чадалт Оросын трактор",
        href: "#/products/category/tractors",
    },
    {
        src: "/img/k-with-green.jpg",
        small: "/img/category-tillage.jpg",
        smallWidth: 640,
        alt: "Хөрс боловсруулах төхөөрөмж чирч буй трактор",
        width: 800,
        height: 600,
        // Name and text come from the K-730M entry in catalog.ts.
        name: "K-730M",
        info: "300 морины хүчин чадалт К-7М цувралын трактор",
        href: "#/products/kirovets-k-730m",
    },
];
const categoryPhotos = {
    tractors: {
        src: "/img/k730-card.jpg",
        alt: "KIROVETS трактор",
        width: 640,
        height: 640,
    },
    tillage: {
        src: "/img/category-tillage.jpg",
        alt: "Хөрс боловсруулах төхөөрөмж",
        width: 640,
        height: 480,
    },
    seeders: {
        src: "/img/featagro-st9000-card.jpg",
        alt: "FEATAGRO үрлүүр",
        width: 640,
        height: 335,
    },
    sprayers: {
        src: "/img/category-sprayer.jpg",
        alt: "Талбайд ажиллаж буй цацагчийн жишээ зураг",
        width: 640,
        height: 360,
    },
};
defineComponent("neq-home-page", (root) => {
    root.innerHTML = `
    ${pageStyles}
    <header class="hero" aria-label="Хөдөө аж ахуйн техник">
      <div class="hero-image">
        ${slides
        .map((slide, index) => `
          <img class="hero-slide ${index === 0 ? "active" : ""}" src="${slide.src}" srcset="${slide.small} ${slide.smallWidth}w, ${slide.src} ${slide.width}w" sizes="100vw" alt="${slide.alt}"
            width="${slide.width}" height="${slide.height}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy" aria-hidden="true"'}
            data-slide="${index}">
        `)
        .join("")}
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-arrows">
          <button type="button" class="hero-arrow previous" aria-label="Өмнөх зураг"><svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 3 6 12 15 21" /></svg></button>
          <button type="button" class="hero-arrow next" aria-label="Дараагийн зураг"><svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 3 18 12 9 21" /></svg></button>
        </div>
        <div class="hero-caption">
          <h1 class="sr-only">Талбайн ажилд тохирсон техник</h1>
          <p class="hero-name"></p>
          <p class="hero-info"></p>
          <a class="hero-button" href="#/products">Дэлгэрэнгүй</a>
        </div>
        <div class="hero-segments" role="group" aria-label="Зургийн удирдлага">
          ${slides.map((_, index) => `<button type="button" data-select-slide="${index}" aria-label="${index + 1}-р зураг" aria-pressed="${index === 0}"></button>`).join("")}
        </div>
        <span class="sr-only hero-progress" aria-live="polite">1 / ${slides.length}</span>
      </div>
    </header>
    <section class="section category-section" aria-labelledby="categories-title">
      <div class="section-heading"><h2 id="categories-title">Техникийн ангилал</h2><a class="text-link" href="#/products">Бүх техник →</a></div>
      <nav class="category-tiles" aria-label="Үндсэн техникийн ангилал">
        ${categories
        .filter((category) => category.id !== "hay")
        .map((category) => {
        const photo = categoryPhotos[category.id];
        return `<a class="category-tile ${category.id}" href="#/products/category/${category.id}">
            <div class="category-photo"><img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div>
            <span class="category-name">${category.name}</span>
          </a>`;
    })
        .join("")}
      </nav>
    </section>
    <section class="section featured featured-home" aria-labelledby="featured-title">
      <div class="section-heading"><h2 id="featured-title">Монгол дахь албан ёсны дилер</h2></div>
      <div class="product-grid">${products.map(productCard).join("")}</div>
    </section>
    <section class="section" aria-labelledby="services-title">
      <h2 id="services-title">Үйлчилгээ</h2>
      ${servicesMarkup()}
    </section>`;
    const current = createSignal(0);
    const slideImages = root.querySelectorAll("[data-slide]");
    const segments = root.querySelectorAll("[data-select-slide]");
    const progress = root.querySelector(".hero-progress");
    const heroName = root.querySelector(".hero-name");
    const heroInfo = root.querySelector(".hero-info");
    const heroButton = root.querySelector(".hero-button");
    function move(direction) {
        current.update((index) => (index + direction + slides.length) % slides.length);
    }
    root.querySelector(".previous")?.addEventListener("click", () => move(-1));
    root.querySelector(".next")?.addEventListener("click", () => move(1));
    segments.forEach((button, index) => {
        button.addEventListener("click", () => current.set(index));
    });
    root.querySelector(".hero")?.addEventListener("keydown", (event) => {
        const key = event.key;
        if (key === "ArrowLeft" || key === "ArrowRight") {
            event.preventDefault();
            move(key === "ArrowLeft" ? -1 : 1);
        }
    });
    return createEffect(() => {
        const index = current();
        slideImages.forEach((image, slideIndex) => {
            image.classList.toggle("active", index === slideIndex);
            image.setAttribute("aria-hidden", String(index !== slideIndex));
        });
        segments.forEach((button, slideIndex) => {
            button.setAttribute("aria-pressed", String(index === slideIndex));
        });
        progress.textContent = `${index + 1} / ${slides.length}`;
        const slide = slides[index];
        heroName.textContent = slide.name;
        heroInfo.textContent = slide.info;
        heroButton.href = slide.href;
    });
});
