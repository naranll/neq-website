import { defineComponent } from "../../framework/component.js";
defineComponent("neq-home-page", (root) => {
    root.innerHTML = `
    <style>
      :host {
        display: block;
        color: var(--color-text, #222820);
      }

      .hero {
        padding: clamp(2rem, 7vw, 5rem) clamp(1.25rem, 5vw, 4rem);
        background: var(--color-hero, #e9ede3);
      }

      h1 {
        max-width: 22ch;
        margin: 0 0 1rem;
        font-size: clamp(1.8rem, 5vw, 3.5rem);
        line-height: 1.15;
      }

      h2 {
        margin: 0 0 0.75rem;
        font-size: 1.3rem;
      }

      p {
        max-width: 60ch;
        margin: 0;
        line-height: 1.6;
      }

      .catalog-link {
        display: inline-block;
        margin-top: 1.5rem;
        padding: 0.75rem 1rem;
        background: var(--color-primary, #304b36);
        color: var(--color-on-primary, #fff);
        font-weight: 700;
        text-decoration: underline;
        text-underline-offset: 0.2em;
      }

      .catalog-link:focus-visible {
        outline: 2px solid var(--color-text, #222820);
        outline-offset: 3px;
      }

      .services {
        padding: clamp(1.5rem, 5vw, 3rem) clamp(1.25rem, 5vw, 4rem);
      }

      .service-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
        gap: 1.5rem;
      }

      h3 {
        margin: 0 0 0.5rem;
        font-size: 1.05rem;
      }
    </style>

    <header class="hero">
      <h1>Хөдөө аж ахуйн техник, тоног төхөөрөмж</h1>
      <p>Бид БНХАУ, ОХУ-аас хөдөө аж ахуйн техник, тоног төхөөрөмж импортолж, энэ салбарт шинээр үйл ажиллагаа эхлүүлж буй байгууллагуудад зөвлөгөө өгдөг.</p>
      <a class="catalog-link" href="#/products">Бүтээгдэхүүн үзэх</a>
    </header>

    <section class="services" aria-labelledby="services-title">
      <h2 id="services-title">Үйлчилгээ</h2>
      <div class="service-list">
        <article>
          <h3>Техник, тоног төхөөрөмжийн импорт</h3>
          <p>Хятад, Оросын хөдөө аж ахуйн техник, тоног төхөөрөмжийг Монголд нийлүүлдэг.</p>
        </article>
        <article>
          <h3>Зөвлөгөө</h3>
          <p>Хөдөө аж ахуйн чиглэлээр бизнес эхлүүлэх гэж буй байгууллагуудад зөвлөгөө өгдөг.</p>
        </article>
      </div>
    </section>
  `;
});
